import type { FitMessage } from '@garmin/fitsdk';

interface LengthDetailsProps {
  lengthMesgs: FitMessage['lengthMesgs'];
}

export function LengthDetails({ lengthMesgs }: LengthDetailsProps) {
  if (!lengthMesgs || lengthMesgs.length === 0) {
    return null;
  }

  const activeLengths = lengthMesgs.filter((l) => l.lengthType === 'active').length;
  const restLengths = lengthMesgs.filter((l) => l.lengthType === 'idle').length;

  return (
    <div className='bg-white rounded-lg shadow-lg p-6'>
      <h2 className='text-2xl font-bold text-blue-900 mb-4'>Swimming Length Details</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4'>
        <div className='bg-blue-50 p-4 rounded-lg'>
          <h3 className='font-medium text-blue-800'>Total Lengths</h3>
          <p className='text-2xl font-bold text-blue-800'>{lengthMesgs.length}</p>
        </div>
        <div className='bg-green-50 p-4 rounded-lg'>
          <h3 className='font-medium text-green-800'>Active Lengths</h3>
          <p className='text-2xl font-bold text-green-800'>{activeLengths}</p>
        </div>
        <div className='bg-orange-50 p-4 rounded-lg'>
          <h3 className='font-medium text-orange-800'>Rest Lengths</h3>
          <p className='text-2xl font-bold text-orange-800'>{restLengths}</p>
        </div>
      </div>
      <p className='text-sm text-green-700 mb-2'>Total {lengthMesgs.length} lengths</p>
      <div className='overflow-x-auto'>
        <table className='min-w-full table-auto'>
          <thead>
            <tr className='bg-green-100'>
              <th className='px-4 py-2 text-left text-sm font-medium text-green-900'>Length</th>
              <th className='px-4 py-2 text-left text-sm font-medium text-green-900'>Type</th>
              <th className='px-4 py-2 text-left text-sm font-medium text-green-900'>Time</th>
              <th className='px-4 py-2 text-left text-sm font-medium text-green-900'>Stroke</th>
              <th className='px-4 py-2 text-left text-sm font-medium text-green-900'>Strokes</th>
              <th className='px-4 py-2 text-left text-sm font-medium text-green-900'>Avg Speed</th>
            </tr>
          </thead>
          <tbody>
            {lengthMesgs.map((length, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-green-50'}>
                <td className='px-4 py-2 text-sm text-gray-900'>{index + 1}</td>
                <td className='px-4 py-2 text-sm'>
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      length.lengthType === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-orange-100 text-orange-800'
                    }`}
                  >
                    {length.lengthType === 'active' ? 'Active' : 'Rest'}
                  </span>
                </td>
                <td className='px-4 py-2 text-sm text-gray-900'>
                  {Math.round(length.totalTimerTime)} s
                </td>
                <td className='px-4 py-2 text-sm text-gray-900'>{length.swimStroke || '-'}</td>
                <td className='px-4 py-2 text-sm text-gray-900'>{length.totalStrokes || '-'}</td>
                <td className='px-4 py-2 text-sm text-gray-900'>
                  {length.avgSpeed ? (length.avgSpeed * 100).toFixed(2) : '-'} cm/s
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
