const RightCard = () => {
  return (
    <div className="relative w-80 h-full rounded-4xl overflow-hidden">

      {/* Background image */}
      <img
        className="h-full w-full object-cover"
        src="https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        alt="women"
      />

      {/* Content overlay */}
      <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">

        {/* Number at top-left */}
        <h2 className="text-2xl font-bold">
          1
        </h2>

        {/* Description at bottom */}
        <div className="flex flex-col gap-4">

          <p className="text-sm">
            Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Voluptatem explicabo
            ea porro impedit cum illum laboriosam.
          </p>

          <button className="w-fit rounded-full border border-white px-4 py-2 text-sm">
            Satisfied
          </button>

        </div>

      </div>

    </div>
  )
}

export default RightCard
