import Title from "./Title";
import Service from "./Service";
import { services } from "../data";
const Services = () => {
  return (
     <section className="section services" id="services">
        <Title title="our" subtitle="services" />
        <div className="services-center">
            {services.map((service) => {
                return (
                    <Service 
                        icon={service.icon}
                        title={service.title}
                        text={service.text} 
                        key={service.id} 
                    />
                    //Service {...service} key={service.id} />
                );
            })};
        </div>
    </section>
  );
};

export default Services;