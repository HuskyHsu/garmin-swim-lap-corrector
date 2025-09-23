import type { FitMessage } from '@garmin/fitsdk';

interface FileInformationProps {
  fileIdMesgs: FitMessage['fileIdMesgs'];
}

export function FileInformation({ fileIdMesgs }: FileInformationProps) {
  if (!fileIdMesgs || fileIdMesgs.length === 0) {
    return null;
  }

  return (
    <div className='bg-white rounded-lg shadow-lg p-6'>
      <h2 className='text-2xl font-bold text-blue-800 mb-4'>File Information</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
        {fileIdMesgs.map((fileId, index) => (
          <div key={index} className='bg-blue-50 p-4 rounded-lg font-medium text-blue-900'>
            <h3 className=' mb-2'>File {index + 1}</h3>
            <div className='space-y-1 text-sm '>
              <p>
                <span>Manufacturer:</span> {fileId.manufacturer}
              </p>
              <p>
                <span>Product:</span> {fileId.garminProduct}
              </p>
              <p>
                <span>Serial Number:</span> {fileId.serialNumber}
              </p>
              <p>
                <span>Created Time:</span> {new Date(fileId.timeCreated).toLocaleString()}
              </p>
              <p>
                <span>File Type:</span> {fileId.type}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
