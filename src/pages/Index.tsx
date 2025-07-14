
import { useState } from 'react';
import { Header } from '@/components/Header';
import { UploadSection } from '@/components/UploadSection';
import { CodeEditor } from '@/components/CodeEditor';
import { ExamplesSection } from '@/components/ExamplesSection';
import { Footer } from '@/components/Footer';

const Index = () => {
  const [generatedCode, setGeneratedCode] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleImageUpload = async (file: File) => {
    setIsProcessing(true);
    
    // Simular processamento da imagem
    setTimeout(() => {
      // Código de exemplo baseado na simulação de conversão
      const exampleCode = `# Código Python gerado a partir dos blocos Scratch
import time

def main():
    # Bloco: "diga 'Olá mundo!'"
    print("Olá mundo!")
    
    # Bloco: "espere 2 segundos"
    time.sleep(2)
    
    # Bloco: "repita 5 vezes"
    for i in range(5):
        print(f"Repetição número {i + 1}")
        
    # Bloco: "diga 'Programa finalizado!'"
    print("Programa finalizado!")

if __name__ == "__main__":
    main()`;
    
      setGeneratedCode(exampleCode);
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 space-y-12">
        {/* Seção de Upload */}
        <UploadSection 
          onImageUpload={handleImageUpload}
          isProcessing={isProcessing}
        />
        
        {/* Editor de Código */}
        {generatedCode && (
          <div className="animate-fade-in">
            <CodeEditor code={generatedCode} />
          </div>
        )}
        
        {/* Seção de Exemplos */}
        <ExamplesSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
