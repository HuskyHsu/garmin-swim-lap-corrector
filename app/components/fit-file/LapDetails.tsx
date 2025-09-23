import type { FitMessage } from '@garmin/fitsdk';
import { Clock, Hand, Hash, MapPin, Target, Zap } from 'lucide-react';
import { Badge } from '~/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '~/components/ui/table';

interface LapDetailsProps {
  lapMesgs: FitMessage['lapMesgs'];
}

export function LapDetails({ lapMesgs }: LapDetailsProps) {
  if (!lapMesgs || lapMesgs.length === 0) {
    return null;
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatSpeed = (speed: number) => {
    // Convert cm/s to m/s and then to pace (min/100m for swimming)
    const metersPerSecond = speed / 100;
    const secondsPer100m = 100 / metersPerSecond;
    const minutes = Math.floor(secondsPer100m / 60);
    const seconds = Math.floor(secondsPer100m % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}/100m`;
  };

  const getStrokeTypeColor = (strokeType: string) => {
    switch (strokeType?.toLowerCase()) {
      case 'freestyle':
        return 'bg-chart-1/20 text-chart-1 border-chart-1/30';
      case 'backstroke':
        return 'bg-chart-2/20 text-chart-2 border-chart-2/30';
      case 'breaststroke':
        return 'bg-chart-3/20 text-chart-3 border-chart-3/30';
      case 'butterfly':
        return 'bg-chart-4/20 text-chart-4 border-chart-4/30';
      default:
        return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  return (
    <Card className='mb-6'>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <CardTitle className='flex items-center gap-2 text-primary'>
            <Target className='h-6 w-6' />
            Lap Details
          </CardTitle>
          <Badge variant='secondary' className='bg-primary/10 text-primary'>
            {lapMesgs.length} laps
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className='rounded-md border border-primary/20'>
          <Table>
            <TableHeader>
              <TableRow className='bg-primary/5 hover:bg-primary/10'>
                <TableHead className='font-semibold text-primary'>
                  <div className='flex items-center gap-2'>
                    <Hash className='h-4 w-4' />
                    Lap
                  </div>
                </TableHead>
                <TableHead className='font-semibold text-primary'>
                  <div className='flex items-center gap-2'>
                    <Clock className='h-4 w-4' />
                    Time
                  </div>
                </TableHead>
                <TableHead className='font-semibold text-primary'>
                  <div className='flex items-center gap-2'>
                    <MapPin className='h-4 w-4' />
                    Distance
                  </div>
                </TableHead>
                <TableHead className='font-semibold text-primary'>
                  <div className='flex items-center gap-2'>
                    <Zap className='h-4 w-4' />
                    Pace
                  </div>
                </TableHead>
                <TableHead className='font-semibold text-primary'>
                  <div className='flex items-center gap-2'>
                    <Hand className='h-4 w-4' />
                    Stroke
                  </div>
                </TableHead>
                <TableHead className='font-semibold text-primary'>Strokes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lapMesgs.map((lap, index) => (
                <TableRow key={index} className='hover:bg-primary/5 transition-colors'>
                  <TableCell className='font-medium'>
                    <Badge
                      variant='outline'
                      className='bg-primary/10 text-primary border-primary/30'
                    >
                      {index + 1}：{lap.firstLengthIndex + 1}
                      {lap.numActiveLengths > 0 &&
                        ' - ' + (lap.firstLengthIndex + lap.numActiveLengths)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className='font-mono'>{formatTime(lap.totalTimerTime)}</span>
                  </TableCell>
                  <TableCell>
                    {lap.totalDistance > 0 ? (
                      <>
                        <span className='font-mono'>{lap.totalDistance.toLocaleString()}</span>
                        <span className='text-muted-foreground text-sm ml-1'>m</span>
                      </>
                    ) : (
                      <span className='text-muted-foreground'>-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {lap.totalDistance > 0 ? (
                      <span className='font-mono'>
                        {formatSpeed((lap.totalDistance / lap.totalTimerTime) * 100)}
                      </span>
                    ) : (
                      <span className='text-muted-foreground'>-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {lap.swimStroke ? (
                      <Badge variant='outline' className={getStrokeTypeColor(lap.swimStroke)}>
                        {lap.swimStroke}
                      </Badge>
                    ) : (
                      <span className='text-muted-foreground'>-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {lap.totalStrokes ? (
                      <span className='font-mono'>{lap.totalStrokes}</span>
                    ) : (
                      <span className='text-muted-foreground'>-</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
