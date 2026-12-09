import LeftText from "./LeftText"
import RightContent from "./RightContent"
const PageContent = () => {
  return (
    <div className='py-20 px-10 flex items-center gap-10 h-[90vh]'>
        <LeftText />
        <RightContent />
    </div>
  )
}

export default PageContent