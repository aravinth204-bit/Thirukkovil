import { Box, Pagination } from "@mui/material";
import { useEffect } from "react";
import PaginationService from "../PaginationService";

const pageSize = 3;


export default function AppPagination() {

    useEffect(() => {
        PaginationService.getData().then(response => {
            console.log(response);
        })
    },[]);
    return (
        <Box justifyContent={"center"} alignItems="center" display={"flex"}
         sx={{
            margin: "20px 0px"
         }}
        
        >
        <Pagination
        count={10}
        />
        </Box>
    );
};