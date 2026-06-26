import { useEffect, useState } from "react";
import "./App.css"

interface CommunityItem {
  id: string;
  rank: string | number;
  trend: string;
  name: string;
  icon: string;
  isMember: boolean | string;
}

function CommunityList() {
  const [communities, setCommunities] = useState<CommunityItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchCommunities = async () => {
      const spreadsheetId = '1eVtAHFzO9zVA_5C214MJzLhqSno1tXJy-FQcj1pwQL4';
      const query = `{ get(limit: 20) { id rank trend name icon isMember } }`;

      try {
        const response = await fetch(`https://api.graphqlsheet.com/api/${spreadsheetId}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'token': 'e3fa8775bf9bc5677ed5eb4e8495a0c115c08f96'
          },
          body: JSON.stringify({ query })
        });

        const responseJSON = await response.json();
        setCommunities(responseJSON.data?.get || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCommunities();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-500 font-medium bg-white rounded-2xl p-6 shadow-xl w-80">
        Loading communities...
      </div>
    );
  }

  const categories = ['Top', 'Near You', 'Sports', 'Aww'];

  return (
    <div className="community-card">
      
      <div className="community-header">
        <h2 className="text-xl font-bold tracking-wide">Top News Communities</h2>
      </div>

      <div className="px-2 divide-y divide-gray-100">
        {communities.map((item) => {
          const isMember = item.isMember === true || item.isMember === 'TRUE';

          return (
            <div key={item.id} className="community-row">
              
              <div className="flex items-center space-x-3">
                <span className="w-4 text-center font-bold text-gray-700 text-sm">{item.rank}</span>
                
                <span className="w-4 text-center text-xs flex items-center justify-center">
                  {item.trend === 'up' && <span className="text-green-500">▲</span>}
                  {item.trend === 'down' && <span className="text-red-500">▼</span>}
                  {item.trend === 'neutral' && <span className="text-gray-400">—</span>}
                </span>

                <img 
                  src={item.icon} 
                  alt={item.name} 
                  className="w-8 h-8 rounded-full object-cover bg-gray-200 border border-gray-200 flex-shrink-0"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://www.redditstatic.com/desktop2x/img/favicon/apple-icon-57x57.png';
                  }}
                />

                <span className="font-semibold text-gray-900 text-sm">r/{item.name}</span>
              </div>

              {!isMember && (
                <button className="btn-join">
                  Join
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-4 pt-2">
        <button className="btn-view-all">
          View All
        </button>
        
        <div className="flex justify-between mt-4 px-1">
          {categories.map((cat) => (
            <span key={cat} className="category-pill">
              {cat}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}

export default CommunityList;