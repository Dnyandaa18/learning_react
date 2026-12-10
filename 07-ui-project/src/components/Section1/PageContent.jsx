import LeftText from "./LeftText"
import RightContent from "./RightContent"
const PageContent = () => {
  return (
    <div className='pt-16px pb-20 px-10 flex gap-10 h-[90vh]'>
        <LeftText />
        <RightContent />
    </div>
  )
}

export default PageContent