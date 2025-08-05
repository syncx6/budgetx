import { forwardRef, KeyboardEvent } from 'react';
import { Loader2, Zap, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface MagicInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
  isLoading?: boolean;
  placeholder?: string;
  className?: string;
}

export const MagicInput = forwardRef<HTMLInputElement, MagicInputProps>(({
  value,
  onChange,
  onSubmit,
  isLoading = false,
  placeholder = "Írj be mindent egybe: kaja 2500...",
  className
}, ref) => {
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isLoading) {
      onSubmit(value);
    }
  };

  const handleSubmit = () => {
    if (!isLoading) {
      onSubmit(value);
    }
  };

  return (
    <div className="relative">
      <div className="relative">
        <input
          ref={ref}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={isLoading}
          className={cn(
            'magic-input pr-20',
            isLoading && 'opacity-50 cursor-not-allowed',
            className
          )}
        />
        
        {/* Submit button */}
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
          <Button 
            onClick={handleSubmit}
            disabled={isLoading || !value.trim()}
            size="sm"
            className="h-8 w-8 rounded-full p-0"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
      
      {/* Usage hints */}
      <div className="mt-3 text-sm text-muted-foreground text-center">
        <div className="flex flex-wrap justify-center gap-4">
          <span>💡 <strong>kaja 2500</strong></span>
          <span>⛽ <strong>benzin 18000 MOL</strong></span>
          <span>🎬 <strong>tegnap mozi 5800</strong></span>
        </div>
      </div>
    </div>
  );
});

MagicInput.displayName = 'MagicInput';