module {
  public type Project = {
    id : Nat;
    name : Text;
    location : Text;
    city : Text;
    propertyType : Text;
    priceRangeMin : Nat;
    priceRangeMax : Nat;
    totalUnits : Nat;
    availableUnits : Nat;
    areaRangeSqft : Text;
    possessionDate : Text;
    reraNumber : Text;
    status : Text;
    description : Text;
    amenities : [Text];
    images : [Text];
    featured : Bool;
  };

  public type Testimonial = {
    id : Nat;
    name : Text;
    location : Text;
    project : Text;
    rating : Nat;
    comment : Text;
  };

  public type CompanyStats = {
    projectsCompleted : Nat;
    yearsInBusiness : Nat;
    happyFamilies : Nat;
    citiesPresent : Nat;
  };
};
