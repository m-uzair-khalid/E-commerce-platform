import React from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
const page = () => {
    const { data: session, status } = useSession()
    const router = useRouter();
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push('/Login')
        }
    }, [status, router])
    return (
        <div>

        </div>
    )
}

export default page
