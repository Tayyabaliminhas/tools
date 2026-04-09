import UtilityToolPage from '../components/UtilityToolPage';
import { UnitConverterTool } from '../components/UtilityTools';

export default function UnitConverterPage() {
  return (
    <UtilityToolPage
      title="Unit Converter"
      description="Convert between common units such as length, weight, and temperature." 
    >
      <UnitConverterTool />
    </UtilityToolPage>
  );
}
