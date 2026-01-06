import Layout from "@/layout";
import AboutPage from "@/pages/about/page";
import AuraPage from "@/pages/aura/page";
import ErrorPage from "@/pages/error/page";
import FanPage from "@/pages/fan/page";
import HomePage from "@/pages/home/page";
import SettingsPage from "@/pages/settings/page";
import { BrowserRouter, Routes, Route } from "react-router";
import AniMePage from "@/pages/anime/page";
import ArmouryPage from "@/pages/armoury/page";
import GpuModePage from "@/pages/gpu/page";
import PowerPage from "@/pages/power/page";

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Layout>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/aura" element={<AuraPage />} />
                    <Route path="/anime" element={<AniMePage />} />
                    <Route path="/armoury" element={<ArmouryPage />} />
                    <Route path="/fan" element={<FanPage />} />
                    <Route path="/gpu-modes" element={<GpuModePage />} />
                    <Route path="/power" element={<PowerPage />} />
                    <Route path="/settings" element={<SettingsPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="*" element={<ErrorPage />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
};

export default AppRouter;