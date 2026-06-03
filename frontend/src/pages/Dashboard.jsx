import { useEffect, useState } from "react"

import DashboardLayout from "../layouts/DashboardLayout"

import DashboardCard from "../components/DashboardCard"

import API from "../services/api"


function Dashboard() {

  const [stats, setStats] = useState({

    campaigns: 0,

    leads: 0,

    conversions: 0,

    posts: 0
  })


  useEffect(() => {

    fetchDashboardStats()

  }, [])


  const fetchDashboardStats = async () => {

    try {

      const response = await API.get(
        "/dashboard/stats/"
      )

      setStats(response.data)

    } catch (error) {

      console.log(error)
    }
  }


  return (

    <DashboardLayout>

      <div>

        <h1 className="text-4xl font-bold mb-8">
          Welcome Back
        </h1>

        <div className="grid grid-cols-4 gap-6">

          <DashboardCard
            title="Total Campaigns"
            value={stats.campaigns}
          />

          <DashboardCard
            title="Generated Leads"
            value={stats.leads}
          />

          <DashboardCard
            title="Conversions"
            value={stats.conversions}
          />

          <DashboardCard
            title="AI Posts"
            value={stats.posts}
          />

        </div>

      </div>

    </DashboardLayout>
  )
}

export default Dashboard