import { ServiceDetail } from "../components/Services/ServiceDetail";
import { printDesignDetail } from "../data/siteContent";

export function PrintDesign() {
  return (
    <ServiceDetail
      heroTitle={
        <>
          Services - Print &amp; <span className="pp-accent">Design</span>
        </>
      }
      detail={printDesignDetail}
    />
  );
}
