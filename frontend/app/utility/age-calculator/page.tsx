import UtilityToolPage from '../components/UtilityToolPage';
import { AgeCalculatorTool } from '../components/UtilityTools';

export default function AgeCalculatorPage() {
  return (
    <UtilityToolPage
      title="Age Calculator"
      description="Calculate age from birth date using a clean, mobile-friendly interface."
    >
      <AgeCalculatorTool />
    </UtilityToolPage>
  );
}
