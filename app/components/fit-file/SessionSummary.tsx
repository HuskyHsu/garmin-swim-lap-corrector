import type { FitMessage } from '@garmin/fitsdk';

interface SessionSummaryProps {
  sessionMesgs: FitMessage['sessionMesgs'];
}

export function SessionSummary({ sessionMesgs }: SessionSummaryProps) {
  if (!sessionMesgs || sessionMesgs.length === 0) {
    return null;
  }

  return (
    <div className='bg-white rounded-lg shadow-lg p-6'>
      <h2 className='text-2xl font-bold text-blue-900 mb-4'>Activity Summary</h2>
      <div className='space-y-4'>
        {sessionMesgs.map((session, index) => (
          <div key={index} className='border border-gray-200 rounded-lg p-4'>
            <h3 className='font-medium text-gray-900 mb-3'>Activity {index + 1}</h3>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4 text-sm'>
              <div className='bg-blue-50 p-3 rounded'>
                <p className='font-medium text-blue-800'>Activity Type</p>
                <p className='text-blue-800 font-semibold'>
                  {session.sport} - {session.subSport}
                </p>
              </div>
              <div className='bg-green-50 p-3 rounded'>
                <p className='font-medium text-green-800'>Total Time</p>
                <p className='text-green-800 font-semibold'>
                  {Math.round(session.totalTimerTime / 60)} minutes
                </p>
              </div>
              <div className='bg-purple-50 p-3 rounded'>
                <p className='font-medium text-purple-800'>Total Distance</p>
                <p className='text-purple-800 font-semibold'>
                  {(session.totalDistance / 100).toFixed(0)} meters
                </p>
              </div>
              <div className='bg-orange-50 p-3 rounded'>
                <p className='font-medium text-orange-800'>Average Speed</p>
                <p className='text-orange-800 font-semibold'>
                  {session.avgSpeed ? session.avgSpeed.toFixed(2) : 0} cm/s
                </p>
              </div>
              {session.avgHeartRate && (
                <div className='bg-red-50 p-3 rounded'>
                  <p className='font-medium text-red-800'>Average Heart Rate</p>
                  <p className='text-red-800 font-semibold'>{session.avgHeartRate} bpm</p>
                </div>
              )}
              <div className='bg-indigo-50 p-3 rounded'>
                <p className='font-medium text-indigo-800'>Total Calories</p>
                <p className='text-indigo-800 font-semibold'>{session.totalCalories} kcal</p>
              </div>
              {session.numLaps && (
                <div className='bg-teal-50 p-3 rounded'>
                  <p className='font-medium text-teal-800'>Laps</p>
                  <p className='text-teal-800 font-semibold'>{session.numLaps} laps</p>
                </div>
              )}
              {session.poolLength && (
                <div className='bg-cyan-50 p-3 rounded'>
                  <p className='font-medium text-cyan-800'>Pool Length</p>
                  <p className='text-cyan-800 font-semibold'>
                    {session.poolLength} {session.poolLengthUnit}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
