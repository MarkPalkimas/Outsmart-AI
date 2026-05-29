interface PathConnectorProps {
  completed: boolean;
  accent: string;
}

export default function PathConnector({ completed, accent }: PathConnectorProps) {
  return (
    <div className="flex ml-10 my-0.5">
      <div
        className="w-0.5 h-7 rounded-full transition-colors duration-300"
        style={{ backgroundColor: completed ? accent : '#E5E5E5' }}
      />
    </div>
  );
}
