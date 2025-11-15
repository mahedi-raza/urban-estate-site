import { motion } from "framer-motion";
import { Star, Phone, Mail, MessageCircle } from "lucide-react";
import { Agent } from "@/data/agents";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface AgentCardProps {
  agent: Agent;
  index?: number;
}

const AgentCard = ({ agent, index = 0 }: AgentCardProps) => {
  const openWhatsApp = () => {
    window.open(`https://wa.me/${agent.whatsapp}`, "_blank");
  };

  const callAgent = () => {
    window.location.href = `tel:${agent.phone}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-card rounded-xl overflow-hidden shadow-md hover-lift"
    >
      {/* Agent Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={agent.image}
          alt={agent.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full flex items-center space-x-1">
          <Star className="w-4 h-4 fill-current" />
          <span className="font-semibold">{agent.rating}</span>
        </div>
      </div>

      {/* Agent Info */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-1">{agent.name}</h3>
        <p className="text-primary text-sm mb-2">{agent.specialty}</p>
        <p className="text-muted-foreground text-sm mb-4">
          {agent.deals} Successful Deals
        </p>

        <div className="flex space-x-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1"
            onClick={callAgent}
          >
            <Phone className="w-4 h-4 mr-1" />
            Call
          </Button>
          <Button
            size="sm"
            className="flex-1 bg-primary hover:bg-primary-glow"
            onClick={openWhatsApp}
          >
            <MessageCircle className="w-4 h-4 mr-1" />
            WhatsApp
          </Button>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="link" className="w-full mt-2 text-primary">
              View Details
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{agent.name}</DialogTitle>
              <DialogDescription>{agent.specialty}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <img
                src={agent.image}
                alt={agent.name}
                className="w-full h-48 object-cover rounded-lg"
              />
              <p className="text-sm text-muted-foreground">{agent.bio}</p>
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <Phone className="w-4 h-4 mr-2 text-primary" />
                  <span>{agent.phone}</span>
                </div>
                <div className="flex items-center text-sm">
                  <Mail className="w-4 h-4 mr-2 text-primary" />
                  <span>{agent.email}</span>
                </div>
                <div className="flex items-center text-sm">
                  <Star className="w-4 h-4 mr-2 text-primary fill-current" />
                  <span>{agent.rating} Rating • {agent.deals} Deals</span>
                </div>
              </div>
              <div className="flex space-x-2 pt-4">
                <Button className="flex-1" onClick={callAgent}>
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>
                <Button className="flex-1" onClick={openWhatsApp}>
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </motion.div>
  );
};

export default AgentCard;
