import UtilityToolPage from '../components/UtilityToolPage';
import { PasswordGeneratorTool } from '../components/UtilityTools';

export default function PasswordGeneratorPage() {
  return (
    <UtilityToolPage
      title="Password Generator"
      description="Generate strong passwords instantly with customizable options."
    >
      <PasswordGeneratorTool />
    </UtilityToolPage>
  );
}
