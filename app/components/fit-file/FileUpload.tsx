import type { FitMessage } from '@garmin/fitsdk';
import { FileText, Loader2, Upload, XCircle } from 'lucide-react';
import { Badge } from '~/components/ui/badge';
import { Button } from '~/components/ui/button';
import { Card, CardContent } from '~/components/ui/card';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  onProcess: () => void;
  selectedFile: File | null;
  isProcessing: boolean;
  // 新增的 props 用於顯示文件信息
  fileInfo?: {
    fileIdMesgs: FitMessage['fileIdMesgs'];
    isFIT: boolean;
    checkIntegrity: boolean;
  };
}

export function FileUpload({
  onFileSelect,
  onProcess,
  selectedFile,
  isProcessing,
  fileInfo,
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

  const fileId = fileInfo?.fileIdMesgs?.[0];

  return (
    <div className='mb-6 space-y-4'>
      {/* 文件上傳區域 - 獨立的 Card */}
      <label htmlFor='file-upload' className='block cursor-pointer'>
        <Card className='border-2 border-dashed border-primary/30 hover:border-primary/50 transition-colors bg-gradient-to-br from-primary/70 to-accent/20'>
          <CardContent className='p-8 text-center' onDrop={handleDrop} onDragOver={handleDragOver}>
            <div className='mb-4'>
              <Upload className='mx-auto h-12 w-12 text-primary-foreground' />
            </div>
            <div className='mb-4'>
              <span className='text-lg font-medium text-primary-foreground hover:text-primary/80 transition-colors'>
                Click to upload or drag and drop
              </span>
            </div>
            <div className='flex items-center justify-center gap-2'>
              <Badge variant='secondary' className='bg-primary/10 text-primary-foreground'>
                FIT files only
              </Badge>
            </div>
          </CardContent>
        </Card>
        <input
          id='file-upload'
          type='file'
          accept='.fit'
          onChange={handleFileChange}
          className='hidden'
        />
      </label>

      {/* 已選擇文件的信息 - 另一個 Card */}
      {selectedFile && (
        <Card className='border-primary/20'>
          <CardContent className='p-4 space-y-3'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-3'>
                <FileText className='h-5 w-5 text-primary' />
                <div>
                  <p className='font-medium text-foreground'>{selectedFile.name}</p>
                  <p className='text-sm text-muted-foreground'>
                    {(selectedFile.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>
              <Button
                onClick={onProcess}
                disabled={isProcessing}
                className='bg-primary hover:bg-primary/90'
              >
                {isProcessing ? (
                  <>
                    <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                    Processing...
                  </>
                ) : (
                  'Process FIT File'
                )}
              </Button>
            </div>

            {/* 文件處理後顯示的信息 */}
            {fileInfo && (
              <div className='space-y-2 pt-2 border-t border-primary/20'>
                {/* 錯誤狀態 */}
                {(!fileInfo.isFIT || !fileInfo.checkIntegrity) && (
                  <div className='flex items-center gap-2 p-2 bg-red-50 text-red-700 rounded text-sm'>
                    <XCircle className='h-4 w-4' />
                    <span>
                      {!fileInfo.isFIT && 'Invalid FIT File'}
                      {!fileInfo.isFIT && !fileInfo.checkIntegrity && ' • '}
                      {!fileInfo.checkIntegrity && 'File Corrupted'}
                    </span>
                  </div>
                )}

                {/* 文件信息 */}
                {fileId && (
                  <div className='text-sm text-muted-foreground space-y-1'>
                    <div>
                      <span className='font-medium text-foreground'>{fileId.manufacturer}</span>
                      <span className='text-xs'> {fileId.garminProduct}</span>
                      <span className='mx-2'>•</span>
                      <span>{new Date(fileId.timeCreated).toLocaleString()}</span>
                      <span className='mx-2'>•</span>
                      <span>Serial: {fileId.serialNumber}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
