import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from '../pages/Home'
import Contact from '../pages/Contact'
import About from '../pages/About'
import Capping from "../pages/products/Capping"
import Bespoke from '../pages/products/Bespoke'
import Foodbeverage from '../pages/products/Foodbeverage'
import Bottle from '../pages/products/Bottle'
import Pump from '../pages/products/Pump'
import Turnkey from '../pages/products/Turnkey'
import Ats from '../pages/glance/Ats'
import Team from '../pages/glance/Team'
import News from '../pages/glance/News'
import Partners from '../pages/glance/Partners'
import Sectorr from "../pages/Sectorr"
import Services from '../pages/Services'
import Consultation from "../pages/Consultation"
import Projectmngmt from "../pages/consultation/Projectmngmt"
import Turnkeymgmt from '../pages/consultation/T-automation'
import LifecycleManagement from '../pages/consultation/Lifecycle'
import ProjectPlanning from '../pages/consultation/Projectplan'
import BespokeShowReview from '../pages/consultation/BespokeShowReview'
import ServiceDetail from '../pages/services/ServiceDetail'
import PrivacyPolicy from '../pages/legal/PrivacyPolicy'
import Terms from '../pages/legal/Terms'
import CookiePolicy from '../pages/legal/CookiePolicy'
import Sitemap from '../pages/legal/Sitemap'
import { SERVICES } from '../../cms/servicesRegistry'
import VisiblePage from '../cms/VisiblePage'

function page(pageId, element) {
  return <VisiblePage pageId={pageId}>{element}</VisiblePage>
}

function Routers() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={page('contact', <Contact />)} />
            <Route path="/about" element={page('about', <About />)} />
            {SERVICES.map((service) => (
              <Route
                key={service.id}
                path={service.path}
                element={page(service.id, <ServiceDetail serviceId={service.id} />)}
              />
            ))}
            <Route path="/capping" element={page('capping', <Capping />)} />
            <Route path="/bottle" element={page('bottle', <Bottle />)} />
            <Route path="/pump" element={page('pump', <Pump />)} />
            <Route path="/turnkey" element={page('turnkey', <Turnkey />)} />
            <Route path="/bespoke" element={page('bespoke', <Bespoke />)} />
            <Route path="/foodbeverage" element={page('foodbeverage', <Foodbeverage />)} />
            <Route path="/ats" element={page('ats', <Ats />)} />
            <Route path="/team" element={page('team', <Team />)} />
            <Route path="/partners" element={page('partners', <Partners />)} />
            <Route path="/news" element={page('news', <News />)} />
            <Route path="/sectors" element={page('sectors', <Sectorr />)} />
            <Route path="/services" element={page('services', <Services />)} />
            <Route path="/products" element={page('services', <Navigate to="/services" replace />)} />
            <Route path="/consultation" element={page('consultation', <Consultation />)} />
            <Route path="/project-management" element={page('project-management', <Projectmngmt />)} />
            <Route path="/turnkey-automation" element={page('turnkey-automation', <Turnkeymgmt />)} />
            <Route path="/lifecycle-management" element={page('lifecycle-management', <LifecycleManagement />)} />
            <Route path="/project-planning" element={page('project-planning', <ProjectPlanning />)} />
            <Route path="/bespoke-show-review-models" element={page('bespoke-show-review-models', <BespokeShowReview />)} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/sitemap" element={<Sitemap />} />
        </Routes>
    )
}

export default Routers
