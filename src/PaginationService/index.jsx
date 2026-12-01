import Event from "../data/Event"


const PaginationService = {
    getData: () => {
        return new Promise((resolve, reject) => {
           resolve({
            count: Event.length,
            data: Event
           }) 
        });
    }
}

export default PaginationService;