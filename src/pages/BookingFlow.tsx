import { useState } from "react";
import { MobileContainer } from "@/components/ui/mobile-container";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, CreditCard, MapPin, Car, Loader2, CheckCircle, Wallet, Smartphone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useParking } from "@/hooks/use-parking";

interface BookingFlowProps {
  selectedSlot: string;
  onBack: () => void;
  onComplete: () => void;
}

export default function BookingFlow({ selectedSlot, onBack, onComplete }: BookingFlowProps) {
  const [duration, setDuration] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [startTime, setStartTime] = useState(new Date().toISOString().slice(0, 16));
  const [isBooking, setIsBooking] = useState(false);
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [promo, setPromo] = useState("");

  const { toast } = useToast();
  const { slots, createBooking } = useParking();

  const slot = slots.find(s => s.id === selectedSlot);
  const totalAmount = slot ? slot.price * duration : 0;

  const handleBooking = async () => {
    if (!slot) return;
    
    setIsBooking(true);
    
    try {
      const vehiclePattern = /^(?:[A-Z]{2}\s?\d{2}\s?[A-Z]{1,2}\s?\d{4})$/i;
      if (!vehiclePattern.test(vehicleNumber.trim())) {
        toast({ title: "Enter a valid vehicle number", description: "Example: MH 43 AB 0001", variant: "destructive" });
        return;
      }

      const result = await createBooking(
        selectedSlot,
        duration,
        paymentMethod,
        new Date(startTime)
      );
      
      if (result.success) {
        toast({
          title: "🎉 Booking Confirmed!",
          description: `Slot ${selectedSlot} booked for ${duration} hour(s)`,
        });
        onComplete();
      } else {
        toast({
          title: "Booking Failed",
          description: result.error || "Please try again",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again later",
        variant: "destructive",
      });
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <MobileContainer>
      <Header title="Book Parking Slot" onBack={onBack} />
      
      <div className="p-4 space-y-6 animate-fade-in">{!slot && <div>Slot not found</div>}
        {/* Slot Details */}
        <Card className="p-6 border-2 border-primary glass animate-slide-in-down shadow-glow-primary">
          <CardContent className="p-0">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-success rounded-2xl flex items-center justify-center shadow-glow-accent animate-pulse-glow">
                  <Car className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold gradient-text">Slot {selectedSlot}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{slot?.floor} • {slot?.distanceFromEntrance}</span>
                  </div>
                </div>
              </div>
              <Badge 
                variant="outline" 
                className={`text-lg px-4 py-2 ${
                  slot?.type === 'premium' ? 'border-warning text-warning' 
                  : slot?.type === 'compact' ? 'border-success text-success'
                  : 'border-primary text-primary'
                }`}
              >
                {slot?.type?.charAt(0).toUpperCase()}{slot?.type?.slice(1)}
              </Badge>
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-gradient-glow rounded-xl p-4">
                <div className="text-2xl font-bold text-primary">₹{slot?.price}/hr</div>
                <div className="text-sm text-muted-foreground">Hourly Rate</div>
              </div>
              <div className="bg-gradient-glow rounded-xl p-4">
                <div className="text-2xl font-bold text-success">₹35000</div>
                <div className="text-sm text-muted-foreground">Purchase Price</div>
              </div>
              <div className="bg-gradient-glow rounded-xl p-4">
                <div className="text-2xl font-bold text-warning">{slot?.distanceFromEntrance}</div>
                <div className="text-sm text-muted-foreground">From Entrance</div>
              </div>
            </div>
            
            {/* Features */}
            <div className="mt-6">
              <h4 className="text-sm font-medium text-muted-foreground mb-3">Features</h4>
              <div className="flex flex-wrap gap-2">
                {slot?.features?.map((feature, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Booking Details */}
        <Card className="p-6 glass animate-slide-in-left hover-lift">
          <CardContent className="p-0 space-y-6">
            <h4 className="text-xl font-bold text-foreground gradient-text">Booking Details</h4>
            
            {/* Start Time */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Start Time</Label>
              <div className="relative">
                <Calendar className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
                <Input
                  type="datetime-local"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="pl-12 py-4 text-lg glass"
                />
              </div>
            </div>

            {/* Duration */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Duration (hours)</Label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setDuration(Math.max(1, duration - 1))}
                  disabled={duration <= 1}
                  className="hover-scale"
                >
                  -
                </Button>
                <div className="flex-1 text-center py-4 bg-gradient-glow rounded-xl font-bold text-2xl text-primary">
                  {duration}
                </div>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setDuration(duration + 1)}
                  className="hover-scale"
                >
                  +
                </Button>
              </div>
            </div>

            {/* Vehicle Number */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Vehicle Number</Label>
              <div className="relative">
                <Car className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="MH 43 AB 0001"
                  value={vehicleNumber}
                  onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
                  className="pl-12 py-4 text-lg glass uppercase tracking-wide"
                />
              </div>
              <p className="text-xs text-muted-foreground">Format: AA 00 AA 0000</p>
            </div>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card className="p-6 glass animate-slide-in-right hover-lift">
          <CardContent className="p-0 space-y-6">
            <h4 className="text-xl font-bold text-foreground gradient-text">Payment Method</h4>

            <div className="grid gap-3">
              {[
                { value: "upi", label: "UPI Payment", icon: Smartphone, desc: "Pay using UPI apps" },
                { value: "card", label: "Credit/Debit Card", icon: CreditCard, desc: "Visa, Mastercard, etc." },
                { value: "wallet", label: "Digital Wallet", icon: Wallet, desc: "Paytm, PhonePe, etc." }
              ].map((method) => (
                <div
                  key={method.value}
                  onClick={() => setPaymentMethod(method.value)}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all hover-scale ${
                    paymentMethod === method.value
                      ? 'border-primary bg-primary/10 shadow-glow-primary'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <method.icon className={`w-6 h-6 ${paymentMethod === method.value ? 'text-primary' : 'text-muted-foreground'}`} />
                    <div>
                      <div className={`font-semibold ${paymentMethod === method.value ? 'text-primary' : 'text-foreground'}`}>
                        {method.label}
                      </div>
                      <div className="text-sm text-muted-foreground">{method.desc}</div>
                    </div>
                    {paymentMethod === method.value && (
                      <CheckCircle className="w-5 h-5 text-primary ml-auto" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Promo Code */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Promo Code</Label>
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Enter promo code"
                  value={promo}
                  onChange={(e) => setPromo(e.target.value.toUpperCase())}
                  className="uppercase"
                />
                <Button variant="outline">Apply</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Price Summary */}
        <Card className="p-6 border-2 border-primary glass animate-bounce-in shadow-glow-primary">
          <CardContent className="p-0 space-y-4">
            <h4 className="text-xl font-bold gradient-text">Price Summary</h4>

            <div className="space-y-4">
              <div className="flex justify-between items-center text-lg">
                <span className="text-foreground">Slot {selectedSlot} × {duration} hour(s)</span>
                <span className="font-semibold">₹{totalAmount}</span>
              </div>
              <div className="flex justify-between items-center text-muted-foreground">
                <span>Vehicle</span>
                <span className="font-medium text-foreground">{vehicleNumber || '—'}</span>
              </div>
              <div className="flex justify-between items-center text-muted-foreground">
                <span>Start</span>
                <span className="font-medium text-foreground">{new Date(startTime).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-muted-foreground">
                <span>Payment</span>
                <span className="font-medium text-foreground capitalize">{paymentMethod}</span>
              </div>
              <hr className="border-border" />
              <div className="flex justify-between items-center text-2xl font-bold">
                <span className="gradient-text">Total Amount</span>
                <span className="text-primary">₹{totalAmount}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Book Button */}
        <Button
          onClick={handleBooking}
          disabled={isBooking}
          className="w-full bg-gradient-primary shadow-glow-primary hover-glow text-xl font-bold py-6 animate-pulse-glow"
          size="lg"
        >
          {isBooking ? (
            <>
              <Loader2 className="w-6 h-6 mr-3 animate-spin" />
              Processing Payment...
            </>
          ) : (
            <>
              <Clock className="w-6 h-6 mr-3" />
              🚗 Book for ₹{totalAmount}
            </>
          )}
        </Button>
      </div>
    </MobileContainer>
  );
}
