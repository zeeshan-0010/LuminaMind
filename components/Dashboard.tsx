
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { AlertCircle, TrendingUp, Users } from 'lucide-react';

const engagementData = [
  { name: 'Mon', usage: 40, chatbot: 24, resources: 16 },
  { name: 'Tue', usage: 30, chatbot: 13, resources: 17 },
  { name: 'Wed', usage: 50, chatbot: 40, resources: 10 },
  { name: 'Thu', usage: 47, chatbot: 29, resources: 18 },
  { name: 'Fri', usage: 69, chatbot: 48, resources: 21 },
  { name: 'Sat', usage: 58, chatbot: 38, resources: 20 },
  { name: 'Sun', usage: 73, chatbot: 43, resources: 30 },
];

const moodData = [
  { name: 'Jan', Stress: 40, Anxiety: 24, Burnout: 15 },
  { name: 'Feb', Stress: 30, Anxiety: 13, Burnout: 22 },
  { name: 'Mar', Stress: 20, Anxiety: 48, Burnout: 29 },
  { name: 'Apr', Stress: 27, Anxiety: 39, Burnout: 20 },
  { name: 'May', Stress: 18, Anxiety: 48, Burnout: 21 },
  { name: 'Jun', Stress: 23, Anxiety: 38, Burnout: 25 },
];

const resourceData = [
  { name: 'Anxiety Guides', value: 400 },
  { name: 'Sleep Audio', value: 300 },
  { name: 'Breathing Videos', value: 300 },
  { name: 'Stress Articles', value: 200 },
];

const COLORS = ['#4A90E2', '#50E3C2', '#F5A623', '#E94B3C'];

const Card: React.FC<{ icon: React.ElementType; title: string; value: string; color: string; }> = ({ icon: Icon, title, value, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-md flex items-center space-x-4">
        <div className={`p-3 rounded-full ${color}`}>
            <Icon className="text-white" size={28}/>
        </div>
        <div>
            <p className="text-gray-500 text-sm">{title}</p>
            <p className="text-2xl font-bold text-brand-dark">{value}</p>
        </div>
    </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-brand-dark">Analytics Dashboard</h1>
      <p className="text-gray-600">Anonymized trends and engagement metrics for institutional insights.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card icon={Users} title="Active Users (Weekly)" value="1,284" color="bg-brand-primary" />
        <Card icon={TrendingUp} title="Avg. Engagement Time" value="12m 45s" color="bg-brand-secondary" />
        <Card icon={AlertCircle} title="High-Risk Alerts" value="14" color="bg-brand-accent" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">Weekly Engagement</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="chatbot" stackId="a" fill="#4A90E2" name="Chatbot Sessions"/>
              <Bar dataKey="resources" stackId="a" fill="#50E3C2" name="Resources Accessed"/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
           <h2 className="text-lg font-semibold mb-4">Popular Resources</h2>
           <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie data={resourceData} cx="50%" cy="50%" labelLine={false} outerRadius={100} fill="#8884d8" dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                        {resourceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                </PieChart>
            </ResponsiveContainer>
        </div>
      </div>
       <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">Reported Concern Trends</h2>
           <ResponsiveContainer width="100%" height={300}>
                <LineChart data={moodData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="Stress" stroke="#F5A623" activeDot={{ r: 8 }} />
                    <Line type="monotone" dataKey="Anxiety" stroke="#E94B3C" />
                    <Line type="monotone" dataKey="Burnout" stroke="#2C3E50" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    </div>
  );
};

export default Dashboard;
