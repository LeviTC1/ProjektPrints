import { ServiceDetail } from "../components/Services/ServiceDetail";
import { embroideryDetail } from "../data/siteContent";

export function Embroidery() {
  return (
    <ServiceDetail
      heroTitle={
        <>
          Services - <span className="pp-accent">Embroidery</span>
        </>
      }
      detail={embroideryDetail}
    />
  );
}
