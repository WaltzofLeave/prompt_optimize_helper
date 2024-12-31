import './App.css'
import Sidebar from "@/components/sidebar/Sidebar.tsx";
import ChatBody from "@/components/chatbody/ChatBody.tsx";

function App() {

  return (
      <div className="relative flex h-full w-full overflow-hidden transition-colors z-0">
          <Sidebar></Sidebar>
          <ChatBody></ChatBody>
      </div>
  )
}

export default App
