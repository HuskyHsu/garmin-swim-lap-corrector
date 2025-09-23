interface FileValidationProps {
  isFIT: boolean;
  checkIntegrity: boolean;
}

export function FileValidation({ isFIT, checkIntegrity }: FileValidationProps) {
  return (
    <div className='bg-white rounded-lg shadow-lg p-6'>
      <h2 className='text-2xl font-bold text-blue-900 mb-4'>File Validation</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <div className='bg-blue-50 p-4 rounded-lg'>
          <h3 className='font-medium text-blue-800'>File Format</h3>
          <p className='text-blue-800 text-lg font-semibold'>
            {isFIT ? '✅ Valid FIT File' : '❌ Invalid FIT File'}
          </p>
        </div>
        <div className='bg-green-50 p-4 rounded-lg'>
          <h3 className='font-medium text-green-800'>File Integrity</h3>
          <p className='text-green-800 text-lg font-semibold'>
            {checkIntegrity ? '✅ File Complete' : '❌ File Corrupted'}
          </p>
        </div>
      </div>
    </div>
  );
}
