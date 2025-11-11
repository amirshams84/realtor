import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTA from '@/components/CTA'

export const metadata = {
  title: 'Terms and Conditions | The Abbas Team',
  description: 'Terms and Conditions for The Abbas Team Real Estate Services',
}

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32 border-t border-gray-200">
        <div className="pt-6">
          <h1 className="text-4xl font-bold text-slate-900 mb-8 uppercase">Terms and Conditions</h1>
          
          <div className="prose prose-slate max-w-none space-y-8">
          <p className="text-slate-600">
            <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4 uppercase">1. Acceptance of Terms</h2>
            <p className="text-slate-600 leading-relaxed">
              By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. 
              If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4 uppercase">2. Use License</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Permission is granted to temporarily download one copy of the materials on The Abbas Team&apos;s website for personal, 
              non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to decompile or reverse engineer any software contained on the website</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4 uppercase">3. Disclaimer</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              The materials on The Abbas Team&apos;s website are provided on an &apos;as is&apos; basis. The Abbas Team makes no warranties, 
              expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied 
              warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual 
              property or other violation of rights.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Further, The Abbas Team does not warrant or make any representations concerning the accuracy, likely results, or 
              reliability of the use of the materials on its website or otherwise relating to such materials or on any sites 
              linked to this site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4 uppercase">4. Limitations</h2>
            <p className="text-slate-600 leading-relaxed">
              In no event shall The Abbas Team or its suppliers be liable for any damages (including, without limitation, damages 
              for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials 
              on The Abbas Team&apos;s website, even if The Abbas Team or a The Abbas Team authorized representative has been notified 
              orally or in writing of the possibility of such damage.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4 uppercase">5. Accuracy of Materials</h2>
            <p className="text-slate-600 leading-relaxed">
              The materials appearing on The Abbas Team&apos;s website could include technical, typographical, or photographic errors. 
              The Abbas Team does not warrant that any of the materials on its website are accurate, complete, or current. 
              The Abbas Team may make changes to the materials contained on its website at any time without notice. However, 
              The Abbas Team does not make any commitment to update the materials.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4 uppercase">6. Real Estate Information</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              All information regarding real estate listings, property details, pricing, and availability is subject to change 
              without notice. All information is deemed reliable but not guaranteed and should be independently reviewed and verified. 
              The Abbas Team is not responsible for any errors or omissions in the property information displayed on this website.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Property listings, images, and descriptions are provided for informational purposes only and do not constitute 
              a representation or warranty of any kind. Prospective buyers and sellers should conduct their own due diligence 
              and consult with appropriate professionals before making any real estate decisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4 uppercase">7. Links</h2>
            <p className="text-slate-600 leading-relaxed">
              The Abbas Team has not reviewed all of the sites linked to its website and is not responsible for the contents 
              of any such linked site. The inclusion of any link does not imply endorsement by The Abbas Team of the site. 
              Use of any such linked website is at the user&apos;s own risk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4 uppercase">8. Modifications</h2>
            <p className="text-slate-600 leading-relaxed">
              The Abbas Team may revise these terms of service for its website at any time without notice. By using this website 
              you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4 uppercase">9. Governing Law</h2>
            <p className="text-slate-600 leading-relaxed">
              These terms and conditions are governed by and construed in accordance with the laws of the State of Maryland, 
              United States, and you irrevocably submit to the exclusive jurisdiction of the courts in that state or location.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4 uppercase">10. Contact Information</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              If you have any questions about these Terms and Conditions, please contact us:
            </p>
            <div className="bg-slate-50 p-6 rounded-lg">
              <p className="text-slate-700 mb-2">
                <strong>The Abbas Team</strong>
              </p>
              <p className="text-slate-600 mb-1">
                241 E. 4th Street, Suite 205<br />
                Frederick, MD 21701
              </p>
              <p className="text-slate-600 mb-1">
                Phone: <a href="tel:5138271932" className="text-teal-600 hover:text-teal-700">513-827-1932</a>
              </p>
              <p className="text-slate-600">
                Email: <a href="mailto:info@abbas-team.com" className="text-teal-600 hover:text-teal-700">info@abbas-team.com</a>
              </p>
            </div>
          </section>
          </div>

          {/* CTA Section */}
          <CTA />
        </div>
      </main>
      
      <Footer />
    </div>
  )
}

