import Image from 'next/image'
import Slider from 'react-infinite-logo-slider'

const SingleSponsor = ({ sponsor }: { sponsor: any }) => { 

  return (
    <Slider.Slide>
      <div className='flex items-center'>
        <Image
          src={sponsor}
          alt="client logo"
          height={50}
          width={80}
          className='rounded-full object-contain '
        />
      </div>
    </Slider.Slide>
  )
}

export default SingleSponsor
