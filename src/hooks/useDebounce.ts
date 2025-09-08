import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Met à jour la valeur "debounced" après le délai spécifié
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Nettoie le timeout si la valeur change (ou si le composant est démonté)
    // Ceci est important pour éviter de mettre à jour la valeur "debounced"
    // si une nouvelle valeur arrive avant la fin du délai précédent.
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Se ré-exécute seulement si `value` ou `delay` change

  return debouncedValue;
}