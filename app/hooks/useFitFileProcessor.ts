import type { FitMessage } from '@garmin/fitsdk';
import { Decoder, Stream } from '@garmin/fitsdk';
import { useState } from 'react';

interface FitFileResult {
  isFIT: boolean;
  checkIntegrity: boolean;
  messages: FitMessage;
  errors: any[];
}

export function useFitFileProcessor() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<FitFileResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setResult(null);
    setError(null);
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

  return {
    file,
    isProcessing,
    result,
    error,
    handleFileSelect,
    processFitFile,
  };
}
