import type { FitMessage } from '@garmin/fitsdk';

interface LapDetailsProps {
  lapMesgs: FitMessage['lapMesgs'];
}

export function LapDetails({ lapMesgs }: LapDetailsProps) {
  if (!lapMesgs || lapMesgs.length === 0) {
    return null;
  }

  return (
    <div className='bg-white rounded-lg shadow-lg p-6'>
      <h2 className='text-2xl font-bold text-blue-900 mb-4'>Lap Details</h2>
      <p className='text-sm text-blue-700 mb-2'>Total {lapMesgs.length} laps</p>
      <div className='overflow-x-auto'>
        <table className='min-w-full table-auto'>
          <thead>
            <tr className='bg-blue-100'>
              <th className='px-4 py-2 text-left text-sm font-medium text-blue-900'>Lap</th>
              <th className='px-4 py-2 text-left text-sm font-medium text-blue-900'>Time</th>
              <th className='px-4 py-2 text-left text-sm font-medium text-blue-900'>Distance</th>
              <th className='px-4 py-2 text-left text-sm font-medium text-blue-900'>Avg Speed</th>
              <th className='px-4 py-2 text-left text-sm font-medium text-blue-900'>Stroke</th>
              <th className='px-4 py-2 text-left text-sm font-medium text-blue-900'>Strokes</th>
            </tr>
          </thead>
          <tbody>
            {lapMesgs.map((lap, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-blue-50'}>
                <td className='px-4 py-2 text-sm text-gray-900'>{index + 1}</td>
                <td className='px-4 py-2 text-sm text-gray-900'>
                  {Math.round(lap.totalTimerTime)} s
                </td>
                <td className='px-4 py-2 text-sm text-gray-900'>{lap.totalDistance} m</td>
                <td className='px-4 py-2 text-sm text-gray-900'>
                  {lap.avgSpeed ? lap.avgSpeed.toFixed(2) : 0} cm/s
                </td>
                <td className='px-4 py-2 text-sm text-gray-900'>{lap.swimStroke || '-'}</td>
                <td className='px-4 py-2 text-sm text-gray-900'>{lap.totalStrokes || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
