import ReflectionForm from '../features/reflection/components/ReflectionForm';

interface ReflectionProps {
  onNavigate?: (tab: string) => void;
}

export default function Reflection({ onNavigate }: ReflectionProps) {
  return (
    <div>
      <ReflectionForm onSaveSuccess={() => onNavigate && onNavigate('home')} />
    </div>
  );
}
