import { styled } from "react-jss"
import { DataGrid } from "@mui/x-data-grid"

export const StyledDataGrid = styled(DataGrid)((theme) => ({
    "& .MuiDataGrid-sortIcon": {
        color: "black",
    },
    "& .MuiDataGrid-menuIconButton": {
        color: "black"
    },
    "& .MuiDataGrid-virtualScrollerContent": {
        backgroundColor: 'white'
    },
    "& .MuiDataGrid-footerContainer": {
        backgroundColor: 'white'
    },
    "& .MuiDataGrid-filler": {
        backgroundColor: 'white'
    },
    "& .MuiDataGrid-columnHeaderTitle": {
        fontWeight: 'bold',
        textTransform: 'uppercase'
    },
}));