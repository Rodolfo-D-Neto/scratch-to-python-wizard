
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
      // Código de exemplo baseado na simulação de conversão para Spike Prime
      const exampleCode = `# Código Python gerado a partir dos blocos LEGO Spike Prime
from spike import PrimeHub, LightMatrix, Button, StatusLight, ForceSensor, MotionSensor, Speaker, ColorSensor, App, DistanceSensor, Motor, MotorPair
from spike.control import wait_for_seconds, wait_until, Timer
import math

# Inicializar o Hub
hub = PrimeHub()

# Inicializar motores e sensores
motor_a = Motor('A')
motor_b = Motor('B')
distance_sensor = DistanceSensor('C')
color_sensor = ColorSensor('D')

def main():
    # Bloco: "motor A girar por 2 segundos"
    motor_a.run_for_seconds(2)
    
    # Bloco: "esperar até sensor de distância < 15 cm"
    wait_until(distance_sensor.get_distance_cm() < 15)
    
    # Bloco: "repetir 3 vezes"
    for i in range(3):
        # Bloco: "tocar som beep"
        hub.speaker.beep(frequency=1000, duration=0.5)
        
        # Bloco: "esperar 1 segundo"
        wait_for_seconds(1)
    
    # Bloco: "se sensor de cor detectar vermelho então"
    if color_sensor.get_color() == 'red':
        # Bloco: "acender LED na cor verde"
        hub.status_light.on('green')
        
    # Bloco: "parar todos os motores"
    motor_a.stop()
    motor_b.stop()
    
    print("Programa LEGO Spike Prime finalizado!")

if __name__ == "__main__":
    main()`;
    
      setGeneratedCode(exampleCode);
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50">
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
