
import { useState, useRef } from 'react';
import { Upload, Image, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

interface UploadSectionProps {
  onImageUpload: (file: File) => void;
  isProcessing: boolean;
}

export const UploadSection = ({ onImageUpload, isProcessing }: UploadSectionProps) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Formato inválido",
        description: "Por favor, selecione uma imagem (PNG, JPG, JPEG)",
        variant: "destructive"
      });
      return;
    }

    setUploadedFile(file);
    onImageUpload(file);
    
    toast({
      title: "Imagem carregada!",
      description: "Processando blocos do Scratch...",
    });
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <section className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Faça Upload da Imagem dos Blocos
        </h2>
        <p className="text-gray-600">
          Carregue uma imagem com blocos do Scratch para converter em Python
        </p>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-6">
          <div
            className={`
              border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200
              ${dragActive 
                ? 'border-scratch-blue bg-blue-50' 
                : 'border-gray-300 hover:border-scratch-blue hover:bg-gray-50'
              }
              ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => !isProcessing && fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
              disabled={isProcessing}
            />

            {isProcessing ? (
              <div className="space-y-4">
                <Loader2 className="h-12 w-12 text-scratch-blue mx-auto animate-spin" />
                <div>
                  <p className="text-lg font-medium text-gray-700">
                    Processando imagem...
                  </p>
                  <p className="text-gray-500">
                    Identificando blocos do Scratch
                  </p>
                </div>
              </div>
            ) : uploadedFile ? (
              <div className="space-y-4">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
                <div>
                  <p className="text-lg font-medium text-gray-700">
                    Arquivo carregado: {uploadedFile.name}
                  </p>
                  <p className="text-gray-500">
                    Clique aqui para selecionar outra imagem
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-scratch-blue to-scratch-purple p-3 rounded-full w-fit mx-auto">
                  <Upload className="h-8 w-8 text-white" />
                </div>
                <div>
                  <p className="text-lg font-medium text-gray-700">
                    Arraste e solte sua imagem aqui
                  </p>
                  <p className="text-gray-500">
                    ou clique para selecionar arquivo
                  </p>
                </div>
                <Button variant="outline" className="mt-4">
                  <Image className="h-4 w-4 mr-2" />
                  Selecionar Imagem
                </Button>
              </div>
            )}
          </div>

          <div className="mt-4 text-sm text-gray-500 text-center">
            Formatos suportados: PNG, JPG, JPEG (máx. 10MB)
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
