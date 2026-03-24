import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useGetYennengaHist } from "../hooks/useYennenga"



const CourbeYennenga = () => {
  const {historiqueYennenga} = useGetYennengaHist();

  return (
    <div className="w-full h-96 bg-white rounded-xl shadow-md p-4">
      <h2 className='text-lg md:text-xl font-semibold'>Yennenga</h2>
      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={historiqueYennenga}>
          <CartesianGrid strokeDasharray="3 3"/>
          <XAxis dataKey="dateUpdate"/>
          <YAxis/>
          <Tooltip/>
          <Line type="monotone" dataKey="prix" stroke="#6366f1" strokeWidth={3}/>
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CourbeYennenga