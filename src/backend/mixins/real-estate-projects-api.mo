import Types "../types/real-estate-projects";
import Lib "../lib/real-estate-projects";

mixin () {
  public query func getProjects() : async [Types.Project] {
    Lib.getProjects();
  };

  public query func getFeaturedProjects() : async [Types.Project] {
    Lib.getFeaturedProjects();
  };

  public query func getProjectById(id : Nat) : async ?Types.Project {
    Lib.getProjectById(id);
  };

  public query func getTestimonials() : async [Types.Testimonial] {
    Lib.getTestimonials();
  };

  public query func getCompanyStats() : async Types.CompanyStats {
    Lib.getCompanyStats();
  };
};
