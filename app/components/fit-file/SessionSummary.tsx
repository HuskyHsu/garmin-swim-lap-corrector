import type { FitMessage } from '@garmin/fitsdk';
import { Activity, Clock, Flame, Heart, MapPin, Target, Waves, Zap } from 'lucide-react';
import { Badge } from '~/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';

interface SessionSummaryProps {
  sessionMesgs: FitMessage['sessionMesgs'];
}

export function SessionSummary({ sessionMesgs }: SessionSummaryProps) {
  if (!sessionMesgs || sessionMesgs.length === 0) {
    return null;
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatSpeed = (speed: number) => {
    // Convert cm/s to m/s and then to pace (min/100m for swimming)
    const metersPerSecond = speed / 100;
    const secondsPer100m = 100 / metersPerSecond;
    const minutes = Math.floor(secondsPer100m / 60);
    const seconds = Math.floor(secondsPer100m % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}/100m`;
  };

  return (
    <Card className='mb-6'>
      <CardHeader>
        <CardTitle className='flex items-center gap-2 text-primary'>
          <Activity className='h-6 w-6' />
          Activity Summary
        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-6'>
        {sessionMesgs.map((session, index) => (
          <Card
            key={index}
            className='bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20'
          >
            <CardHeader className='pb-3'>
              <div className='flex items-center justify-between'>
                <CardTitle className='text-lg'>Activity {index + 1}</CardTitle>
                <Badge variant='secondary' className='bg-primary/10 text-primary'>
                  {session.sport} - {session.subSport}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
                {/* Total Time */}
                <Card className='bg-chart-1/10 border-chart-1/30'>
                  <CardContent className='p-4'>
                    <div className='flex items-center gap-2 mb-2'>
                      <Clock className='h-4 w-4 text-chart-1' />
                      <p className='font-medium text-chart-1'>Total Time</p>
                    </div>
                    <p className='text-lg font-bold text-chart-1'>
                      {formatTime(session.totalTimerTime)}
                    </p>
                  </CardContent>
                </Card>

                {/* Total Distance */}
                <Card className='bg-chart-2/10 border-chart-2/30'>
                  <CardContent className='p-4'>
                    <div className='flex items-center gap-2 mb-2'>
                      <MapPin className='h-4 w-4 text-chart-2' />
                      <p className='font-medium text-chart-2'>Distance</p>
                    </div>
                    <p className='text-lg font-bold text-chart-2'>
                      {session.totalDistance.toLocaleString()}m
                    </p>
                  </CardContent>
                </Card>

                {/* Average Pace */}
                <Card className='bg-chart-3/10 border-chart-3/30'>
                  <CardContent className='p-4'>
                    <div className='flex items-center gap-2 mb-2'>
                      <Zap className='h-4 w-4 text-chart-3' />
                      <p className='font-medium text-chart-3'>Avg Pace</p>
                    </div>
                    <p className='text-lg font-bold text-chart-3'>
                      {session.avgSpeed ? formatSpeed(session.avgSpeed) : 'N/A'}
                    </p>
                  </CardContent>
                </Card>

                {/* Total Calories */}
                <Card className='bg-chart-4/10 border-chart-4/30'>
                  <CardContent className='p-4'>
                    <div className='flex items-center gap-2 mb-2'>
                      <Flame className='h-4 w-4 text-chart-4' />
                      <p className='font-medium text-chart-4'>Calories</p>
                    </div>
                    <p className='text-lg font-bold text-chart-4'>{session.totalCalories} kcal</p>
                  </CardContent>
                </Card>

                {/* Heart Rate (if available) */}
                {session.avgHeartRate && (
                  <Card className='bg-destructive/10 border-destructive/30'>
                    <CardContent className='p-4'>
                      <div className='flex items-center gap-2 mb-2'>
                        <Heart className='h-4 w-4 text-destructive' />
                        <p className='font-medium text-destructive'>Avg HR</p>
                      </div>
                      <p className='text-lg font-bold text-destructive'>
                        {session.avgHeartRate} bpm
                      </p>
                    </CardContent>
                  </Card>
                )}

                {/* Number of Laps */}
                {session.numLaps && (
                  <Card className='bg-chart-5/10 border-chart-5/30'>
                    <CardContent className='p-4'>
                      <div className='flex items-center gap-2 mb-2'>
                        <Target className='h-4 w-4 text-chart-5' />
                        <p className='font-medium text-chart-5'>Laps</p>
                      </div>
                      <p className='text-lg font-bold text-chart-5'>{session.numLaps}</p>
                    </CardContent>
                  </Card>
                )}

                {/* Pool Length */}
                {session.poolLength && (
                  <Card className='bg-accent/10 border-accent/30'>
                    <CardContent className='p-4'>
                      <div className='flex items-center gap-2 mb-2'>
                        <Waves className='h-4 w-4 text-accent-foreground' />
                        <p className='font-medium text-accent-foreground'>Pool</p>
                      </div>
                      <p className='text-lg font-bold text-accent-foreground'>
                        {session.poolLength}
                        {session.poolLengthUnit}
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
}
