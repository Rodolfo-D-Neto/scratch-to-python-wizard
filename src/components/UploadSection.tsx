
import { useState, useRef } from 'react';
import { Upload, Image, Loader2, CheckCircle, Camera, Cpu, Code } from 'lucide-react';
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
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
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
    
    // Criar preview da imagem
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string);
    };
    reader.readAsDataURL(file);
    
    onImageUpload(file);
    
    toast({
      title: "Imagem carregada!",
      description: "Processando blocos do LEGO Spike Prime...",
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
          Carregue uma imagem com blocos do LEGO Spike Prime para converter em Python
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {/* Seção de Upload */}
        <Card>
          <CardContent className="p-6">
            <div
              className={`
                border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200
                ${dragActive 
                  ? 'border-blue-600 bg-blue-50' 
                  : 'border-gray-300 hover:border-blue-600 hover:bg-gray-50'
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
                  <Loader2 className="h-12 w-12 text-blue-600 mx-auto animate-spin" />
                  <div>
                    <p className="text-lg font-medium text-gray-700">
                      Processando imagem...
                    </p>
                    <p className="text-gray-500">
                      Identificando blocos do LEGO Spike Prime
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
                  <div className="bg-gradient-to-r from-blue-600 to-yellow-500 p-3 rounded-full w-fit mx-auto">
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

        {/* Preview da Imagem */}
        {previewUrl && (
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">Preview da Imagem</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <img 
                  src={previewUrl} 
                  alt="Preview dos blocos Spike" 
                  className="w-full h-64 object-contain rounded"
                />
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Processo de Conversão */}
      <div className="max-w-4xl mx-auto">
        <Card className="bg-gradient-to-r from-blue-50 to-yellow-50 border-blue-200">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-center text-gray-800">
              Como funciona a conversão?
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center space-y-2">
                <div className="bg-blue-600 p-3 rounded-full w-fit mx-auto">
                  <Camera className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-medium text-gray-800">1. Análise da Imagem</h4>
                <p className="text-sm text-gray-600">
                  OCR identifica texto e formas dos blocos do Spike Prime
                </p>
              </div>
              
              <div className="text-center space-y-2">
                <div className="bg-yellow-500 p-3 rounded-full w-fit mx-auto">
                  <Cpu className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-medium text-gray-800">2. Interpretação</h4>
                <p className="text-sm text-gray-600">
                  IA reconhece comandos de motores, sensores e lógica
                </p>
              </div>
              
              <div className="text-center space-y-2">
                <div className="bg-green-600 p-3 rounded-full w-fit mx-auto">
                  <Code className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-medium text-gray-800">3. Conversão Python</h4>
                <p className="text-sm text-gray-600">
                  Gera código Python usando a biblioteca do Spike Prime
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
