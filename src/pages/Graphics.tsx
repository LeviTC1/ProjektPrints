import { ServiceDetail } from "../components/Services/ServiceDetail";
import { graphicsDetail } from "../data/siteContent";

export function Graphics() {
  return (
    <ServiceDetail
      heroTitle={
        <>
          Services - <span className="pp-accent">Graphics</span>
        </>
      }
      detail={graphicsDetail}
    />
  );
}
