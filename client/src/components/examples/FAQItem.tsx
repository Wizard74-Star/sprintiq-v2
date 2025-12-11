import FAQItem from '../FAQItem';
import { Accordion } from "@/components/ui/accordion";

export default function FAQItemExample() {
  return (
    <div className="p-8 max-w-2xl">
      <Accordion type="single" collapsible>
        <FAQItem
          value="item-1"
          question="What is AI-Native Agile Planning?"
          answer="AI-Native Agile Planning combines traditional agile methodologies with artificial intelligence to provide intelligent sprint planning, automated task distribution, and predictive analytics for better team performance."
        />
      </Accordion>
    </div>
  );
}
