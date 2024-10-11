import React from "react";
import { Routes, Route } from "react-router-dom";
import {
    Box
} from "@mui/material";
import AppBarHeader from "./views/AppBarHeader";
import Overview from "./views/Main/Overview";
import Ftes from "./views/WhatIfScenarios/Ftes/Ftes";
import EnhanceSystem from "./views/EnhanceSystem/EnhanceSystem";
import ProductionRouting from "./views/WhatIfScenarios/ProductionRouting/ProductionRouting";
import WhatIfs from "./views/WhatIfScenarios/WhatIfs";
import Login from "./views/Chatbot/Login";
import Replenishment from "./views/WhatIfScenarios/Replenishment/Replenishment";
import SupplierPrioritization from "./views/WhatIfScenarios/SupplierPrioritization/SupplierPrioritization"

function AppRoutes() {

    return (
        <Routes>
            <Route path="/" element={
                <>
                    <AppBarHeader />
                    <Box>
                        <Overview />
                    </Box>
                </>
            } />
            <Route path="whatIfScenarios" element={
                <>
                    <AppBarHeader />
                    <Box sx={{ m: 3 }}>
                        <WhatIfs />
                    </Box>
                </>
            } />
            <Route path="whatIfScenarios/productionSchedule" element={
                <>
                    <AppBarHeader />
                    <Box sx={{ m: 3 }}>
                        <Ftes />
                    </Box>
                </>
            } />
            <Route path="whatIfScenarios/transport" element={
                <>
                    <AppBarHeader />
                    <Box sx={{ m: 3 }}>
                        <ProductionRouting />
                    </Box>
                </>
            } />
            <Route path="whatIfScenarios/replenishment" element={
                <>
                    <AppBarHeader />
                    <Box sx={{ m: 3 }}>
                        <Replenishment />
                    </Box>
                </>
            } />
            <Route path="whatIfScenarios/supplierPrioritization" element={
                <>
                    <AppBarHeader />
                    <Box sx={{ m: 3 }}>
                        <SupplierPrioritization />
                    </Box>
                </>
            } />
            <Route path="enhanceSystem/ontology" element={
                <>
                    <AppBarHeader />
                    <Box sx={{ m: 3 }}>
                        <EnhanceSystem tab={0} />
                    </Box>
                </>
            } />
            <Route path="enhanceSystem/dataMapping" element={
                <>
                    <AppBarHeader />
                    <Box sx={{ m: 3 }}>
                        <EnhanceSystem tab={1} />
                    </Box>
                </>
            } />
            <Route path="enhanceSystem/dataLoad" element={
                <>
                    <AppBarHeader />
                    <Box sx={{ m: 3 }}>
                        <EnhanceSystem tab={2} />
                    </Box>
                </>
            } />
            <Route path="chatbot" element={
                <>
                    <Login />
                </>
            } />
        </Routes>
    )

}

export default AppRoutes;