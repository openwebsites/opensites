"use client";
import Image from "next/image"
import { useEffect, useState } from "react";

const DeveloperFlow = () => {
    const [devFlowData, setDevFlowData] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('/api/page-data')
                if (!res.ok) throw new Error('Failed to fetch')
                const data = await res.json()
                setDevFlowData(data?.developerFlowData)
            } catch (error) {
                console.error('Error fetching services:', error)
            }
        }

        fetchData()
    }, [])

    return (
        <section className="dark:bg-smokyBlack/30">
            <div className="container">
                <div className="flex flex-col gap-6 sm:gap-10 items-center justify-center py-12 sm:py-20">
                    <h2 className="text-center">What we provide</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                            {devFlowData?.features?.map((value: any, index: any) => {
                                return (
                                    <div key={index} className="h-full w-full border border-smokyBlack/10 dark:border-white/10 rounded-xl p-6 lg:p-9 flex flex-col justify-center gap-5">
                                        <Image src={value?.icon} alt="icon" width={32} height={32} />
                                        <div className="flex flex-col gap-3">
                                            <h6 className="font-bold">{value?.title}</h6>
                                            <p className="text-secondary">{value?.description}</p>
                                        </div>
                                    </div>
                                )
                            })}

                        </div>
                </div>
            </div>
        </section>
    )
}

export default DeveloperFlow