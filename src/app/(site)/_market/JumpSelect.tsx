'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import OrnateSelect from '@/components/OrnateSelect';

/** A dropdown whose choices are pages: picking one goes there. */
export default function JumpSelect({ label, options, value = '', placeholder, stay }: { label: string; options: { value: string; label: string }[]; value?: string; placeholder?: string; stay?: boolean }) {
  const router = useRouter();
  const [picked, setPicked] = useState('');
  return (
    <OrnateSelect
      label={label}
      value={picked || value}
      placeholder={placeholder}
      options={options}
      onChange={(href) => {
        setPicked(href);
        router.push(href, { scroll: !stay });
      }}
    />
  );
}
