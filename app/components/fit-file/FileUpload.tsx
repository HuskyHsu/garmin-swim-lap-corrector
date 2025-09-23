interface FileUploadProps {
  onFileSelect: (file: File) => void;
  onProcess: () => void;
  selectedFile: File | null;
  isProcessing: boolean;
}

export function FileUpload({
  onFileSelect,
  onProcess,
  selectedFile,
  isProcessing,
}: FileUploadProps) {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files[0];
    if (droppedFile && droppedFile.name.endsWith('.fit')) {
      onFileSelect(droppedFile);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  return (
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

      {selectedFile && (
        <div className='mt-4 p-4 bg-blue-50 rounded-lg'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='font-medium text-blue-900'>{selectedFile.name}</p>
              <p className='text-sm text-blue-600'>{(selectedFile.size / 1024).toFixed(2)} KB</p>
            </div>
            <button
              onClick={onProcess}
              disabled={isProcessing}
              className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed'
            >
              {isProcessing ? 'Processing...' : 'Process FIT File'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
