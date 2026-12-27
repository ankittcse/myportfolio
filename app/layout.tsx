import '@fontsource-variable/geist'
import '@fontsource-variable/inter'
import './style.css'
const title="Ankit Kishor | Software Engineer", description="Backend engineering, cloud infrastructure and deployment automation. Explore Ankit’s work with AWS, Azure, FastAPI and Express."
export const metadata={metadataBase:new URL('https://ankitkishor.netlify.app'),title,description,icons:{icon:'/ak.svg'},openGraph:{title,description,type:'website',images:['/ankit-kishor.jpg']}}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
