import UtilityToolPage from '../components/UtilityToolPage';
import { WordCounterTool } from '../components/UtilityTools';

export default function WordCounterPage() {
  return (
    <UtilityToolPage
      title="Word Counter"
      description="Count words and characters in text quickly and accurately."
    >
      <WordCounterTool />
    </UtilityToolPage>
  );
}
