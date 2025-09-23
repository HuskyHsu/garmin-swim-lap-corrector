import type { FitMessage } from '@garmin/fitsdk';
import { Activity, Clock, Hand, Hash, Pause, Play, Waves, Zap } from 'lucide-react';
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

interface LengthDetailsProps {
  lengthMesgs: FitMessage['lengthMesgs'];
}

export function LengthDetails({ lengthMesgs }: LengthDetailsProps) {
  if (!lengthMesgs || lengthMesgs.length === 0) {
    return null;
  }

  const activeLengths = lengthMesgs.filter((l) => l.lengthType === 'active').length;
  const restLengths = lengthMesgs.filter((l) => l.lengthType === 'idle').length;

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatSpeed = (speed: number) => {
    // Convert to pace (min/100m for swimming)
    const metersPerSecond = speed;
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
        <CardTitle className='flex items-center gap-2 text-primary'>
          <Waves className='h-6 w-6' />
          Swimming Length Details
        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-6'>
        {/* Summary Cards */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          <Card className='bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20'>
            <CardContent className='p-4'>
              <div className='flex items-center gap-2 mb-2'>
                <Waves className='h-5 w-5 text-primary' />
                <p className='font-medium text-primary'>Total Lengths</p>
              </div>
              <p className='text-2xl font-bold text-primary'>{lengthMesgs.length}</p>
            </CardContent>
          </Card>

          <Card className='bg-gradient-to-br from-chart-1/10 to-chart-1/5 border-chart-1/20'>
            <CardContent className='p-4'>
              <div className='flex items-center gap-2 mb-2'>
                <Play className='h-5 w-5 text-chart-1' />
                <p className='font-medium text-chart-1'>Active Lengths</p>
              </div>
              <p className='text-2xl font-bold text-chart-1'>{activeLengths}</p>
            </CardContent>
          </Card>

          <Card className='bg-gradient-to-br from-chart-4/10 to-chart-4/5 border-chart-4/20'>
            <CardContent className='p-4'>
              <div className='flex items-center gap-2 mb-2'>
                <Pause className='h-5 w-5 text-chart-4' />
                <p className='font-medium text-chart-4'>Rest Lengths</p>
              </div>
              <p className='text-2xl font-bold text-chart-4'>{restLengths}</p>
            </CardContent>
          </Card>
        </div>

        {/* Data Table */}
        <div className='rounded-md border border-primary/20'>
          <Table>
            <TableHeader>
              <TableRow className='bg-primary/5 hover:bg-primary/10'>
                <TableHead className='font-semibold text-primary'>
                  <div className='flex items-center gap-2'>
                    <Hash className='h-4 w-4' />
                    Length
                  </div>
                </TableHead>
                <TableHead className='font-semibold text-primary'>
                  <div className='flex items-center gap-2'>
                    <Activity className='h-4 w-4' />
                    Type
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
                    <Hand className='h-4 w-4' />
                    Stroke
                  </div>
                </TableHead>
                <TableHead className='font-semibold text-primary'>Strokes</TableHead>
                <TableHead className='font-semibold text-primary'>
                  <div className='flex items-center gap-2'>
                    <Zap className='h-4 w-4' />
                    Pace
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lengthMesgs.map((length, index) => (
                <TableRow key={index} className='hover:bg-primary/5 transition-colors'>
                  <TableCell className='font-medium'>
                    <Badge
                      variant='outline'
                      className='bg-primary/10 text-primary border-primary/30'
                    >
                      {index + 1}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant='outline'
                      className={
                        length.lengthType === 'active'
                          ? 'bg-chart-1/20 text-chart-1 border-chart-1/30'
                          : 'bg-chart-4/20 text-chart-4 border-chart-4/30'
                      }
                    >
                      <div className='flex items-center gap-1'>
                        {length.lengthType === 'active' ? (
                          <Play className='h-3 w-3' />
                        ) : (
                          <Pause className='h-3 w-3' />
                        )}
                        {length.lengthType === 'active' ? 'Active' : 'Rest'}
                      </div>
                    </Badge>
                  </TableCell>
                  <TableCell className='font-mono'>{formatTime(length.totalTimerTime)}</TableCell>
                  <TableCell>
                    {length.swimStroke ? (
                      <Badge variant='outline' className={getStrokeTypeColor(length.swimStroke)}>
                        {length.swimStroke}
                      </Badge>
                    ) : (
                      <span className='text-muted-foreground'>-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {length.totalStrokes ? (
                      <span className='font-medium'>{length.totalStrokes}</span>
                    ) : (
                      <span className='text-muted-foreground'>-</span>
                    )}
                  </TableCell>
                  <TableCell className='font-mono'>
                    {length.avgSpeed ? (
                      formatSpeed(length.avgSpeed)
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
