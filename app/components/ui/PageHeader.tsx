interface PageHeaderProps {
  title: string;
  description: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className='text-center mb-8'>
      <h1 className='text-4xl font-bold text-primary mb-2'>{title}</h1>
      <p className='text-primary/70'>{description}</p>
    </header>
  );
}
