import LeftText from "./LeftText"
import RightContent from "./RightContent"
const PageContent = () => {
  return (
    <div classname='py-10 px-10 flex items-center gap-20 h-[90vh]'>
        <LeftText />
        <RightContent />
    </div>
  )
}

export default PageContent