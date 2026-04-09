import UtilityToolPage from '../components/UtilityToolPage';
import { RandomNumberTool } from '../components/UtilityTools';

export default function RandomNumberPage() {
  return (
    <UtilityToolPage
      title="Random Number Generator"
      description="Generate random numbers for games, testing, and decision-making." 
    >
      <RandomNumberTool />
    </UtilityToolPage>
  );
}
