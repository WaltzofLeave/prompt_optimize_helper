import './App.css'
import Sidebar from "@/components/sidebar/Sidebar.tsx";
import ChatBody from "@/components/chatbody/ChatBody.tsx";
import {ChatProvider} from "@/context/ChatContext.tsx";

function App() {

  return (
      <div className="relative flex h-full w-full overflow-hidden transition-colors z-0">
          <ChatProvider>
          <Sidebar></Sidebar>
          <ChatBody></ChatBody>
          </ChatProvider>
      </div>
  )
}

export default App
