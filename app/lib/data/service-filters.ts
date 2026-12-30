import type {Service,ServiceCategory,VehicleType,AvailabilityFilter} from "./types/Service"

export interface ServiceFilters {
    category?:ServiceCategory
    vehicle?:VehicleType
    query?:string
    availability?: AvailabilityFilter;
}


export function filterServices(services:readonly Service[],filters:ServiceFilters  ={}):Service[]{

 const query = normalizeText(filters.query?? "")

  return services.filter((service)=>{
    const matchesCategory =  filters.category === undefined || 
        service.category === filters.category

    const matchesVehicle = filters.vehicle === undefined ||
    service.vehicles.includes(filters.vehicle)

    const searchableFields = [
        service.name,
        service.summary,
        service.category,
        ...service.vehicles,
        ...service.includes
    ]

    const matchesQuery = query === "" ||  searchableFields.some((field)=>normalizeText(field).includes(query));

    const serviceAvailability:AvailabilityFilter = 
    service.availability === "24/7" ? "24/7" : "scheduled"

    const matchesAvailability =
  filters.availability === undefined ||
  serviceAvailability === filters.availability;


    return matchesCategory && matchesVehicle && matchesQuery && matchesAvailability
  })
}

function normalizeText(value:string):string{
    return value.trim().toLowerCase();
} 