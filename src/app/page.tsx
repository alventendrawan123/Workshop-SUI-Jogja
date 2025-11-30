"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WalletConnection } from "@/components/WalletConnection";
import { NFTGallery } from "@/components/NFTGallery"; 
import Balance from "@/components/Balance";
import { TransferForm } from "@/components/TransferForm";
import Escrow from "@/components/Escrow";
import Faucet from "@/components/transaction/Faucet";
import ListMyEscrow from "@/components/ui/ListMyEscrow";

export default function page() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-4xl font-bold">Workshop SUI - Frontend</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <span>Start Here!</span>
        <WalletConnection/>
        <Balance/>
        <Faucet/>
        <Escrow/>
        <ListMyEscrow/>
        <TransferForm/>
        <NFTGallery/>
      </CardContent>
    </Card>
  )
};


