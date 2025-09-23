import type { FitMessage } from '@garmin/fitsdk';
import { Decoder, Stream } from '@garmin/fitsdk';
import { useState } from 'react';
import type { Route } from './+types/home';

interface FitFileResult {
  isFIT: boolean;
  checkIntegrity: boolean;
  messages: FitMessage;
  errors: any[];
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'FIT File Reader' },
    { name: 'description', content: 'Garmin FIT File Swimming Data Processor' },
  ];
}

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<FitFileResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      setError(null);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files[0];
    if (droppedFile && droppedFile.name.endsWith('.fit')) {
      setFile(droppedFile);
      setResult(null);
      setError(null);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const processFitFile = async () => {
    if (!file) return;

    setIsProcessing(true);
    setError(null);

    try {
      // Convert file to ArrayBuffer
      const arrayBuffer = await file.arrayBuffer();
      const buffer = new Uint8Array(arrayBuffer);

      // Parse using Garmin SDK
      const stream = Stream.fromBuffer(buffer);
      console.log('isFIT (static method): ' + Decoder.isFIT(stream));

      const decoder = new Decoder(stream);
      const isFIT = decoder.isFIT();
      const checkIntegrity = decoder.checkIntegrity();

      console.log('isFIT (instance method): ' + isFIT);
      console.log('checkIntegrity: ' + checkIntegrity);

      const { messages, errors } = decoder.read();

      console.log('Errors:', errors);
      console.log('Messages:', messages);

      setResult({
        isFIT: isFIT,
        checkIntegrity: checkIntegrity,
        messages,
        errors,
      });
    } catch (err) {
      console.error('Error processing FIT file:', err);
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 p-8'>
      <div className='max-w-4xl mx-auto'>
        <header className='text-center mb-8'>
          <h1 className='text-4xl font-bold text-blue-900 mb-2'>
            FIT File Swimming Data Processor
          </h1>
          <p className='text-blue-600'>Upload your Garmin FIT file to analyze swimming data</p>
        </header>

        {/* File Upload Area */}
        <div className='bg-white rounded-lg shadow-lg p-6 mb-6'>
          <div
            className='border-2 border-dashed border-blue-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors'
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            <div className='mb-4'>
              <svg
                className='mx-auto h-12 w-12 text-blue-400'
                stroke='currentColor'
                fill='none'
                viewBox='0 0 48 48'
              >
                <path
                  d='M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02'
                  strokeWidth={2}
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </div>
            <div className='mb-4'>
              <label htmlFor='file-upload' className='cursor-pointer'>
                <span className='text-lg font-medium text-blue-600 hover:text-blue-500'>
                  Click to upload
                </span>
                <span className='text-gray-500'> or drag and drop</span>
              </label>
              <input
                id='file-upload'
                type='file'
                accept='.fit'
                onChange={handleFileChange}
                className='hidden'
              />
            </div>
            <p className='text-sm text-gray-500'>FIT files only</p>
          </div>

          {file && (
            <div className='mt-4 p-4 bg-blue-50 rounded-lg'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='font-medium text-blue-900'>{file.name}</p>
                  <p className='text-sm text-blue-600'>{(file.size / 1024).toFixed(2)} KB</p>
                </div>
                <button
                  onClick={processFitFile}
                  disabled={isProcessing}
                  className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed'
                >
                  {isProcessing ? 'Processing...' : 'Process FIT File'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Error Display */}
        {error && (
          <div className='bg-red-50 border border-red-200 rounded-lg p-4 mb-6'>
            <h3 className='text-red-800 font-medium mb-2'>Error</h3>
            <p className='text-red-600'>{error}</p>
          </div>
        )}

        {/* Results Display */}
        {result && (
          <div className='space-y-6'>
            {/* File Validation */}
            <div className='bg-white rounded-lg shadow-lg p-6'>
              <h2 className='text-2xl font-bold text-blue-900 mb-4'>File Validation</h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div className='bg-blue-50 p-4 rounded-lg'>
                  <h3 className='font-medium text-blue-800'>File Format</h3>
                  <p className='text-blue-800 text-lg font-semibold'>
                    {result.isFIT ? '✅ Valid FIT File' : '❌ Invalid FIT File'}
                  </p>
                </div>
                <div className='bg-green-50 p-4 rounded-lg'>
                  <h3 className='font-medium text-green-800'>File Integrity</h3>
                  <p className='text-green-800 text-lg font-semibold'>
                    {result.checkIntegrity ? '✅ File Complete' : '❌ File Corrupted'}
                  </p>
                </div>
              </div>
            </div>

            {/* File Information */}
            {result.messages.fileIdMesgs && result.messages.fileIdMesgs.length > 0 && (
              <div className='bg-white rounded-lg shadow-lg p-6'>
                <h2 className='text-2xl font-bold text-blue-900 mb-4'>File Information</h2>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                  {result.messages.fileIdMesgs.map((fileId, index) => (
                    <div key={index} className='bg-blue-50 p-4 rounded-lg'>
                      <h3 className='font-medium text-blue-900 mb-2'>File {index + 1}</h3>
                      <div className='space-y-1 text-sm text-blue-800'>
                        <p>
                          <span className='font-medium text-blue-900'>Manufacturer:</span>{' '}
                          {fileId.manufacturer}
                        </p>
                        <p>
                          <span className='font-medium text-blue-900'>Product:</span>{' '}
                          {fileId.garminProduct}
                        </p>
                        <p>
                          <span className='font-medium text-blue-900'>Serial Number:</span>{' '}
                          {fileId.serialNumber}
                        </p>
                        <p>
                          <span className='font-medium text-blue-900'>Created Time:</span>{' '}
                          {new Date(fileId.timeCreated).toLocaleString()}
                        </p>
                        <p>
                          <span className='font-medium text-blue-900'>File Type:</span>{' '}
                          {fileId.type}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Session Summary */}
            {result.messages.sessionMesgs && result.messages.sessionMesgs.length > 0 && (
              <div className='bg-white rounded-lg shadow-lg p-6'>
                <h2 className='text-2xl font-bold text-blue-900 mb-4'>Activity Summary</h2>
                <div className='space-y-4'>
                  {result.messages.sessionMesgs.map((session, index) => (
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
                          <p className='text-indigo-800 font-semibold'>
                            {session.totalCalories} kcal
                          </p>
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
            )}

            {/* Lap Details */}
            {result.messages.lapMesgs && result.messages.lapMesgs.length > 0 && (
              <div className='bg-white rounded-lg shadow-lg p-6'>
                <h2 className='text-2xl font-bold text-blue-900 mb-4'>Lap Details</h2>
                <p className='text-sm text-blue-700 mb-2'>
                  Total {result.messages.lapMesgs.length} laps
                </p>
                <div className='overflow-x-auto'>
                  <table className='min-w-full table-auto'>
                    <thead>
                      <tr className='bg-blue-100'>
                        <th className='px-4 py-2 text-left text-sm font-medium text-blue-900'>
                          Lap
                        </th>
                        <th className='px-4 py-2 text-left text-sm font-medium text-blue-900'>
                          Time
                        </th>
                        <th className='px-4 py-2 text-left text-sm font-medium text-blue-900'>
                          Distance
                        </th>
                        <th className='px-4 py-2 text-left text-sm font-medium text-blue-900'>
                          Avg Speed
                        </th>
                        <th className='px-4 py-2 text-left text-sm font-medium text-blue-900'>
                          Stroke
                        </th>
                        <th className='px-4 py-2 text-left text-sm font-medium text-blue-900'>
                          Strokes
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.messages.lapMesgs.map((lap, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-blue-50'}>
                          <td className='px-4 py-2 text-sm text-gray-900'>{index + 1}</td>
                          <td className='px-4 py-2 text-sm text-gray-900'>
                            {Math.round(lap.totalTimerTime)} s
                          </td>
                          <td className='px-4 py-2 text-sm text-gray-900'>{lap.totalDistance} m</td>
                          <td className='px-4 py-2 text-sm text-gray-900'>
                            {lap.avgSpeed ? lap.avgSpeed.toFixed(2) : 0} cm/s
                          </td>
                          <td className='px-4 py-2 text-sm text-gray-900'>
                            {lap.swimStroke || '-'}
                          </td>
                          <td className='px-4 py-2 text-sm text-gray-900'>
                            {lap.totalStrokes || '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Length Details for Swimming */}
            {result.messages.lengthMesgs && result.messages.lengthMesgs.length > 0 && (
              <div className='bg-white rounded-lg shadow-lg p-6'>
                <h2 className='text-2xl font-bold text-blue-900 mb-4'>Swimming Length Details</h2>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4'>
                  <div className='bg-blue-50 p-4 rounded-lg'>
                    <h3 className='font-medium text-blue-800'>Total Lengths</h3>
                    <p className='text-2xl font-bold text-blue-800'>
                      {result.messages.lengthMesgs.length}
                    </p>
                  </div>
                  <div className='bg-green-50 p-4 rounded-lg'>
                    <h3 className='font-medium text-green-800'>Active Lengths</h3>
                    <p className='text-2xl font-bold text-green-800'>
                      {result.messages.lengthMesgs.filter((l) => l.lengthType === 'active').length}
                    </p>
                  </div>
                  <div className='bg-orange-50 p-4 rounded-lg'>
                    <h3 className='font-medium text-orange-800'>Rest Lengths</h3>
                    <p className='text-2xl font-bold text-orange-800'>
                      {result.messages.lengthMesgs.filter((l) => l.lengthType === 'idle').length}
                    </p>
                  </div>
                </div>
                <p className='text-sm text-green-700 mb-2'>
                  Total {result.messages.lengthMesgs.length} lengths
                </p>
                <div className='overflow-x-auto'>
                  <table className='min-w-full table-auto'>
                    <thead>
                      <tr className='bg-green-100'>
                        <th className='px-4 py-2 text-left text-sm font-medium text-green-900'>
                          Length
                        </th>
                        <th className='px-4 py-2 text-left text-sm font-medium text-green-900'>
                          Type
                        </th>
                        <th className='px-4 py-2 text-left text-sm font-medium text-green-900'>
                          Time
                        </th>
                        <th className='px-4 py-2 text-left text-sm font-medium text-green-900'>
                          Stroke
                        </th>
                        <th className='px-4 py-2 text-left text-sm font-medium text-green-900'>
                          Strokes
                        </th>
                        <th className='px-4 py-2 text-left text-sm font-medium text-green-900'>
                          Avg Speed
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.messages.lengthMesgs.map((length, index) => (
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
                          <td className='px-4 py-2 text-sm text-gray-900'>
                            {length.swimStroke || '-'}
                          </td>
                          <td className='px-4 py-2 text-sm text-gray-900'>
                            {length.totalStrokes || '-'}
                          </td>
                          <td className='px-4 py-2 text-sm text-gray-900'>
                            {length.avgSpeed ? (length.avgSpeed * 100).toFixed(2) : '-'} cm/s
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Errors Display */}
            {result.errors && result.errors.length > 0 && (
              <div className='bg-white rounded-lg shadow-lg p-6'>
                <h2 className='text-2xl font-bold text-red-900 mb-4'>Parsing Errors</h2>
                <div className='bg-red-50 p-4 rounded-lg'>
                  <pre className='text-sm text-red-800 overflow-auto max-h-48'>
                    {JSON.stringify(result.errors, null, 2)}
                  </pre>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
