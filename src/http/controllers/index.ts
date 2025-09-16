import { MakeFetchEvents } from "@/use-cases/factories/make-fetch-events";
import { EventsController } from "./events";
import { MakeSyncUser } from "@/use-cases/factories/make-sync-user";
import { MakeSetUserRole } from "@/use-cases/factories/make-set-user-role";
import { UsersController } from "./users";
import { EventsRequestsController } from "./events-requests";
import { MakeFetchEventsRequests } from "@/use-cases/factories/make-fetch-events-requests";
import { MakeApproveEventRequest } from "@/use-cases/factories/make-approve-event-request";
import { MakeCreateEventRequest } from "@/use-cases/factories/make-create-event-request";
import { MakeRefuseEventRequest } from "@/use-cases/factories/make-refuse-event-request";
import { OrganizersRequestsController } from "./organizers-requests";
import { MakeCreateOrganizerRequest } from "@/use-cases/factories/make-create-organizer-request";
import { MakeFetchOrganizersRequests } from "@/use-cases/factories/make-fetch-organizers-request";
import { MakeApproveOrganizerRequest } from "@/use-cases/factories/make-approve-organizer-request";
import { MakeRefuseOrganizerRequest } from "@/use-cases/factories/make-refuse-organizer-request";
import { EventController } from "./event";
import { MakeSaveResults } from "@/use-cases/factories/make-save-results";
import { MakeFetchEventResults } from "@/use-cases/factories/make-fetch-event-results";
import { WebhookController } from "./webhook";
import { SupabaseOrderRepository } from "@/repositories/supabase/supabase-order-repository";
import { supabase } from "@/lib/supabase";
import { SupabaseEventRepository } from "@/repositories/supabase/supabase-event-repository";
import { SupabaseUserRepository } from "@/repositories/supabase/supabase-user-repository";
import { stripeClient } from "@/lib/stripe";
import { resend } from "@/lib/resend";
import { CheckoutController } from "./checkout";
import { MakeCreateCheckout } from "@/use-cases/factories/make-create-checkout";
import { MakeFetchEvent } from "@/use-cases/factories/make-fetch-event";
import { MakeFetchOrganizerEvents } from "@/use-cases/factories/make-fetch-organizer-events";

export const controllers = [
    new EventsController(MakeFetchEvents(), MakeFetchOrganizerEvents()),
    new UsersController(MakeSyncUser(), MakeSetUserRole()),
    new EventsRequestsController(
        MakeCreateEventRequest(),
        MakeFetchEventsRequests(),
        MakeApproveEventRequest(),
        MakeRefuseEventRequest()
    ),
    new OrganizersRequestsController(
        MakeCreateOrganizerRequest(),
        MakeFetchOrganizersRequests(),
        MakeApproveOrganizerRequest(),
        MakeRefuseOrganizerRequest()
    ),
    new EventController(MakeSaveResults(), MakeFetchEventResults(), MakeFetchEvent()),
    new CheckoutController(MakeCreateCheckout()),

    // depois fazer os use-cases para nao injetar repositories
    new WebhookController(
        new SupabaseOrderRepository(supabase),
        new SupabaseEventRepository(supabase),
        new SupabaseUserRepository(supabase),
        stripeClient,
        resend,
    )
]